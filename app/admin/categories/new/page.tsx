import CategoryForm from "@/components/admin/category/CategoryForm";

export default function NewCategoryPage() {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Create Category
        </h1>

        <p className="text-gray-500">
          Add a new product category.
        </p>
      </div>

      <CategoryForm />

    </div>
  );
}