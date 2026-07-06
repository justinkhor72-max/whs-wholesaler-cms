"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Category = {
  id: string;
  name: string;
};

type Product = {
  id: string;
  name: string;
  description: string;
  packaging: string;
  category_id: string;
  image_url: string;
  is_featured: boolean;
};

export default function EditProductForm({
  product,
}: {
  product: Product;
}) {

  const supabase = createClient();

  const router = useRouter();

  const [categories, setCategories] =
    useState<Category[]>([]);

  const [name, setName] =
    useState(product.name);

  const [description, setDescription] =
    useState(product.description || "");

  const [packaging, setPackaging] =
    useState(product.packaging || "");

  const [categoryId, setCategoryId] =
    useState(product.category_id);

  const [featured, setFeatured] =
    useState(product.is_featured);

  const [imageUrl, setImageUrl] =
    useState(product.image_url);

  const [file, setFile] =
    useState<File | null>(null);

  const [preview, setPreview] =
  useState("");

  const [loading, setLoading] =
    useState(false);

  useEffect(() => {

    async function loadCategories() {

      const { data } =
        await supabase
          .from("categories")
          .select("id,name")
          .order("name");

      setCategories(data || []);
    }

    loadCategories();

  }, []);

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    setLoading(true);

    let newImageUrl = imageUrl;

    try {

      if (file) {

        const extension =
          file.name.split(".").pop();

        const fileName =
          `${Date.now()}.${extension}`;

        const { error: uploadError } =
          await supabase.storage
            .from("WHS_bucket/Product")
            .upload(
              fileName,
              file
            );

        if (uploadError) {

          alert(uploadError.message);

          setLoading(false);

          return;
        }

        const { data } =
          supabase.storage
            .from("WHS_bucket/Product")
            .getPublicUrl(fileName);

        newImageUrl =
          data.publicUrl;
      }

      const { error } =
        await supabase
          .from("products")
          .update({
            name,
            description,
            packaging,
            category_id: categoryId,
            image_url: newImageUrl,
            is_featured: featured,
          })
          .eq("id", product.id);

      if (error) {

        alert(error.message);

        setLoading(false);

        return;
      }

      router.push(
        "/admin/products"
      );

      router.refresh();

    } catch (err) {

      alert(
        "Something went wrong."
      );
    }

    setLoading(false);
  }

  return (

    <form
      onSubmit={handleSubmit}
      className="
        space-y-6
        rounded-xl
        border
        bg-white
        p-8
        shadow-sm
      "
    >

      {/* Current Image */}

      <div>

        <label className="mb-2 block font-medium">
          Current Image
        </label>

        <img
          src={imageUrl}
          alt={name}
          className="
            h-48
            rounded-lg
            border
            object-contain
          "
        />

      </div>

      {/* Product Name */}

      <div>

        <label className="mb-2 block font-medium">
          Product Name
        </label>

        <input
          value={name}
          onChange={(e) =>
            setName(e.target.value)
          }
          className="
            w-full
            rounded-lg
            border
            p-3
          "
        />

      </div>

      {/* Category */}

      <div>

        <label className="mb-2 block font-medium">
          Category
        </label>

        <select
          value={categoryId}
          onChange={(e) =>
            setCategoryId(
              e.target.value
            )
          }
          className="
            w-full
            rounded-lg
            border
            p-3
          "
        >

          {categories.map(
            (category) => (

              <option
                key={category.id}
                value={category.id}
              >
                {category.name}
              </option>

            )
          )}

        </select>

      </div>

      {/* Description */}

      <div>

        <label className="mb-2 block font-medium">
          Description
        </label>

        <textarea
          rows={5}
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          className="
            w-full
            rounded-lg
            border
            p-3
          "
        />

      </div>

      {/* Packaging */}

      <div>

        <label className="mb-2 block font-medium">
          Packaging
        </label>

        <input
          value={packaging}
          onChange={(e) =>
            setPackaging(
              e.target.value
            )
          }
          className="
            w-full
            rounded-lg
            border
            p-3
          "
        />

      </div>

      {/* New Image */}

      <div>

        <label className="mb-2 block font-medium">
          Replace Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const selected =
              e.target.files?.[0];

            if (!selected) return;

            // Release old preview
            if (preview) {
              URL.revokeObjectURL(preview);
            }

            if (
              !selected.type.startsWith(
                "image/"
              )
            ) {

              alert(
                "Please select an image."
              );

              return;

            }

            if (
              selected.size >
              4 * 1024 * 1024
            ) {

              alert(
                "Image must be smaller than 4MB."
              );

              return;

            }

            setFile(selected);

            setPreview(
              URL.createObjectURL(selected)
            );
          }}
        />
        {preview && (
          <div className="mt-5">

            <p className="mb-2 text-sm text-gray-500">
              Preview
            </p>

            <img
              src={preview}
              alt="Preview"
              className="
                h-48
                w-48
                rounded-lg
                border
                object-contain
              "
            />

          </div>

        )}

      </div>

      {/* Featured */}

      <div className="flex gap-3">

        <input
          type="checkbox"
          checked={featured}
          onChange={(e) =>
            setFeatured(
              e.target.checked
            )
          }
        />

        <label>
          Featured Product
        </label>

      </div>

      <button
        disabled={loading}
        className="
          rounded-lg
          bg-black
          px-6
          py-3
          text-white
          disabled:opacity-50
        "
      >
        {loading
          ? "Saving..."
          : "Save Changes"}
      </button>

    </form>
  );
}