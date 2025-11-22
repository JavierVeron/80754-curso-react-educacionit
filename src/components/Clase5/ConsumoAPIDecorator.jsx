import useApi from "./useApi"

const ConsumoAPIDecorator = () => {
    // Consumo API #1
    //const resultado = useApi("https://fakestoreapi.com/products");

    // Consumo API #2 (modifico algunas propiedades para que funcione correctamente)
    const resultado = useApi("https://api.escuelajs.co/api/v1/products");
    console.log(resultado);
    
    resultado.forEach(item => {
        item.image = item.images[item.images.length - 1];
    })
    
    return resultado;
}

export default ConsumoAPIDecorator