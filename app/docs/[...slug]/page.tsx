export default async function ProductDetails({ params }: any) {
  const { slug } = await params;
  console.log(slug);
  if (slug.length === 2) {
    return (
      <div>
        查看{slug[0]}的概念{slug[1]}的文档
      </div>
    );
  }
  return <div>文档主页</div>;
}
