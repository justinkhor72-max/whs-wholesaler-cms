"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

interface Category {
  id: string;
  name: string;
  slug: string;
  category_code: string;
  short_description: string | null;
  image_url: string | null;
  is_active: boolean;
}

interface CategoryFormProps {
  category?: Category;
}

export default function CategoryForm({
  category,
}: CategoryFormProps) {

  const supabase = createClient();

  const router = useRouter();

  const [name, setName] = useState(
    category?.name ?? ""
  );

  const [
    shortDescription,
    setShortDescription,
  ] = useState(
    category?.short_description ?? ""
  );

  const [active, setActive] =
    useState(
      category?.is_active ?? true
    );

  const [file, setFile] =
    useState<File | null>(null);

  const [preview, setPreview] =
  useState("");

  const [loading, setLoading] =
    useState(false);

  // Cleanup preview URL
    useEffect(() => {
      return () => {
        if (preview) {
          URL.revokeObjectURL(preview);
        }
      };
    }, [preview]);

  async function generateCategoryCode() {

    const { data } =
      await supabase
        .from("categories")
        .select("category_code");

    if (!data || data.length === 0) {
      return "C001";
    }

    const numbers = data.map((item) =>
      parseInt(
        item.category_code.replace(
          "C",
          ""
        )
      )
    );

    const max =
      Math.max(...numbers);

    return `C${String(
      max + 1
    ).padStart(3, "0")}`;
  }

  function generateSlug(
    name: string
  ) {

    return name
      .toLowerCase()
      .trim()
      .replace(
        /[^a-z0-9\s-]/g,
        ""
      )
      .replace(
        /\s+/g,
        "-"
      );

  }

  async function uploadImage() {

    if (!file) {

      return category?.image_url ?? "";

    }

    const extension =
      file.name
        .split(".")
        .pop();

    const fileName =
      `category/${Date.now()}.${extension}`;

    const {
      error: uploadError,
    } =
      await supabase.storage
        .from("WHS_bucket")
        .upload(
          fileName,
          file
        );

    if (uploadError) {

      throw new Error(
        uploadError.message
      );

    }

    const { data } =
      supabase.storage
        .from("WHS_bucket")
        .getPublicUrl(
          fileName
        );

    return data.publicUrl;

  }

  async function handleSubmit(
    e: React.FormEvent
  ) {

    e.preventDefault();

    setLoading(true);

    try {

      const slug =
        generateSlug(name);

      const imageUrl =
        await uploadImage();

      if (category) {

        const { error } =
          await supabase
            .from("categories")
            .update({

              name,

              slug,

              short_description:
                shortDescription,

              image_url:
                imageUrl,

              is_active:
                active,

            })
            .eq(
              "id",
              category.id
            );

        if (error) {

          alert(error.message);

          setLoading(false);

          return;

        }

      } else {

        const categoryCode =
          await generateCategoryCode();
        const { error } =
          await supabase
            .from("categories")
            .insert({

              name,

              slug,

              category_code:
                categoryCode,

              short_description:
                shortDescription,

              image_url:
                imageUrl,

              is_active:
                active,

            });

        if (error) {

          alert(error.message);

          setLoading(false);

          return;

        }

      }

      router.push(
        "/admin/categories"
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

        {category?.image_url && (
          <img
            src={
              category.image_url
            }
            alt={category.name}
            className="
              mt-4
              h-32
              w-32
              rounded-lg
              border
              object-cover
            "
          />
        )}
      </div>

      <div>

        <label
          className="
            mb-2
            block
            font-medium
          "
        >
          Category Name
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

        <label
          className="
            mb-2
            block
            font-medium
          "
        >
          Short Description
        </label>

        <textarea
          rows={4}
          value={
            shortDescription
          }
          onChange={(e) =>
            setShortDescription(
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

        <label
          className="
            mb-2
            block
            font-medium
          "
        >
          Category Image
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

      <div
        className="
          flex
          items-center
          gap-3
        "
      >

        <input
          type="checkbox"
          checked={active}
          onChange={(e) =>
            setActive(
              e.target.checked
            )
          }
        />

        <label>
          Active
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
          : category
          ? "Update Category"
          : "Save Category"}

      </button>

    </form>

  );

}