import { Category } from "../category/category.model";
import { IProduct } from "./product.interface";
import { Product } from "./product.model";

// export const createProductToDB = async(productData : IProduct, image: string | null)=>{
//     const product = await Product.create({...productData, image});
//     return product;
// }


// const generateUniqueSlug = async (name: string) => {
//   const baseSlug = slugify(name, {
//     lower: true,
//     strict: true,
//     trim: true,
//   });

//   let slug = baseSlug;
//   let count = 1;

//   while (await Product.exists({ slug })) {
//     slug = `${baseSlug}-${count++}`;
//   }

//   return slug;
// };

const generateSKU = () => {
  const random = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `PRD-${Date.now()}-${random}`;
};

export const createProductToDB = async (
  productData: Partial<IProduct>,
  image: string | null
) => {
  // Generate slug
  //   const slug = await generateUniqueSlug(productData.name);

  // Generate SKU

  // Validate category
  const category = await Category.findById(productData.category);

  if (!category) {
    throw new Error("Category not found.");
  }

  // Validate brand (optional)
  //   if (productData.brand) {
  //     const brand = await Brand.findById(productData.brand);

  //     if (!brand) {
  //       throw new Error("Brand not found.");
  //     }
  //   }

  // Validate discount
  if (productData.discountPrice != null) {
    if (productData.price == null) {
      throw new Error(
        "Regular price is required when discount price is provided."
      );
    }

    if (productData.discountPrice >= productData.price) {
      throw new Error("Discount price must be less than the regular price.");
    }
  }

  // Create product
  const product = await Product.create({
    ...productData,
    thumbnail: image,
  });

  return product;
  //   await Product.findById(product._id)
  //     .populate("category")
  //     .populate("brand");
};
export const getSingleProductFromDB = async (id: string) => {
  const product = await Product.findById(id);
  return product;
};
export const updateSingleProductInDB = async (id: string, productData: Partial<IProduct>, image: string | null) => {
  const product = await Product.findByIdAndUpdate(
    id,
    { ...productData, thumbnail: image },
    { new: true }
  );
  return product;
};
export const deleteSingleProductFromDB = async (id: string) => {
  const product = await Product.findByIdAndDelete(id);
  return product;
};
export const getAllProductsFromDB = async () => {
  const products = await Product.find();
  return products;
}