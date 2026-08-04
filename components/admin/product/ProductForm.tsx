"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

type Category = {
  id: string;
  name: string;
};

export default function ProductForm() {
  const supabase = createClient();

  const router = useRouter();

  const [categories, setCategories] =
    useState<Category[]>([]);

  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");

  const [packaging, setPackaging] =
    useState("");

  const [categoryId, setCategoryId] =
    useState("");

  const [featured, setFeatured] =
    useState(false);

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
          .eq("is_active", true)
          .order("name");

      setCategories(data || []);
    }

    loadCategories();

  }, [supabase]);

  // Cleanup preview URL
  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  async function generateProductCode() {

    const { data } =
        await supabase
        .from("products")
        .select("product_code");

    if (!data || data.length === 0) {
        return "P001";
    }

    const numbers =
        data.map((item) =>
        parseInt(
            item.product_code.replace(
            "P",
            ""
            )
        )
        );

    const max =
        Math.max(...numbers);

    return `P${String(
        max + 1
    ).padStart(3, "0")}`;
  }

  function generateSlug(
    name: string,
    productCode: string
  ) {
    return (
      name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-") +
      "-" +
      productCode.toLowerCase()
    );
  }

  async function handleSubmit(
    e: React.FormEvent
  ) {
    e.preventDefault();

    setLoading(true);

    try {

      const productCode =
        await generateProductCode();

      const slug =
        generateSlug(
          name,
          productCode
        );

      let imageUrl = "";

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

        imageUrl =
          data.publicUrl;
      }

      const { error } =
        await supabase
          .from("products")
          .insert({
            name,
            slug,
            product_code:
              productCode,

            description,

            packaging,

            inquiry_email:
              "khorhungleng@gmail.com",

            category_id:
              categoryId,

            image_url:
              imageUrl,

            is_featured:
              featured,
          });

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

      <div>
        <label className="mb-2 block font-medium">
          Product Name
        </label>

        <input
          required
          value={name}
          onChange={(e) =>
            setName(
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

      <div>
        <label className="mb-2 block font-medium">
          Category
        </label>

        <select
          required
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
          <option value="">
            Select Category
          </option>

          {categories.map(
            (category) => (

              <option
                key={
                  category.id
                }
                value={
                  category.id
                }
              >
                {category.name}
              </option>

            )
          )}
        </select>
      </div>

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

      <div>
        <label className="mb-2 block font-medium">
          Product Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const selected = e.target.files?.[0];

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
          : "Save Product"}
      </button>

    </form>
  );
}