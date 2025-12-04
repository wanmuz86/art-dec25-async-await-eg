import  { Component } from 'react'
import axios from 'axios';

// 1) To declare the structure / type of the props
interface Props  {}

// 2) To declare the structure / type of the state
interface State  {
    data: any;
    loading:boolean;
    error:string|any
}

// <>-> Declare type of props and state
export default class AsyncClassExample extends Component<Props, State> {

    constructor(props:{}){
        super(props);
        // declare and intiialize the state
        this.state = {
            data:null,
            loading:false,
            error:null
        }
    }
    // equivalent to useEffect -> lifecycle after the component is loaded
    async componentDidMount() {
        this.setState({loading:true});
          try {
            const response = await axios.get("https://dummyjson.com/products/2");
            // Updating the state for successful
            this.setState({data:response.data, loading:false});
        }
        catch (error){
            // Updating the state for error
            this.setState({error:'something is wrongt', loading:false});
        }
    }

  render() {
    // Object destructuring in ES6
    // const data = this.state.data ....
    const {data, loading, error} = this.state;
     if (loading) return <div>Loading...</div>;
       if (error) return <div>{error}</div>;
    return (
      <div>
         <h1>Data:</h1>
        <p>{JSON.stringify(data)}</p>
      </div>
    )
  }
}