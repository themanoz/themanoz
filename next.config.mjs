import createMDX from "@next/mdx";

const withMDX = createMDX();

export default withMDX({
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  pageExtensions: ["ts", "tsx", "js", "jsx", "mdx"],
});
