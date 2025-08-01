import Header from './component/Header';
import Hero from './component/Hero';
import ContactForm from './component/ContactForm';
import Footer from './component/Footer';
import Condition from './component/Condition';
import Loop from './component/Loop';
import Useref from './component/Useref';
import UseState from './component/UseState';
import Todo from './component/Todo';
import Form from './component/Form';
import Useffect from './component/Useffect';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import HomePage from './pages/HomePage';
import ProductPage from './pages/ProductPage';
import ProfilePage from './pages/ProfilePage';
import NotFound from './pages/NotFound';
import Menu from './component/Menu';

const App = () => {
  
  const itemObj = {
    name:'saidur',
    age:30,
    city:'Dhaka'
  }

  const BtnClick = () =>{
    alert('Button click')
  }

  return (
    <div>

      <BrowserRouter>
      <Menu />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/product/:id/:name' element={<ProductPage />} />
          <Route path='/profile' element={<ProfilePage />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      
      <Header />
      <br/>
      <Form />
      <br/>
      <Useffect />
      <br/>
      <Todo />
      <Useref/>
      <UseState />
      <Condition/>
      <Loop/>
      <Hero item={itemObj} ChildButtonClick={BtnClick} />
      <ContactForm />
      <Footer />
    </div>
  );
};

export default App;