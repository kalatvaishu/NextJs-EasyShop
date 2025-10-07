import SingleProduct from "../../../componets/SingleProduct";


const page = async ({ params }) => {
    const { Id } = params;
    console.log(Id)
  const res = await fetch(`https://dummyjson.com/products/${Id}`);
  const data = await res.json();
  // console.log(data)
  return (
    <div>
      <SingleProduct products={data}/>
    </div>
  );
};

export default page;
