import './App.css'
import MyComponent from "./components/my-components/MyComponent.tsx";
import {products} from "./data/productList.ts";
import MyProduct from "./components/my-product/MyProduct.tsx";

function App() {

    return (
        <>
            <MyComponent title={'Hello!'}>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Ad culpa, earum error, et ex fugit laborum laudantium necessitatibus
                nulla officia, perspiciatis quas quidem rerum totam ut.
                Distinctio minima reiciendis temporibus.
            </MyComponent>

            {
                products.map((product,index) => (
                    <MyProduct product={product} key={index}/>
                ))
            }
        </>
    )
}

export default App
