import {
  Box,
  Container,
  Heading,
  Input,
  useColorModeValue,
  VStack,
  Button,
  useToast,
} from '@chakra-ui/react';
import React from 'react';
import { useProductStore } from '../store/product';

const CreatePage = () => {
  const [newProduct, setNewProduct] = React.useState({
    name: '',
    desc: '',
    price: '',
    image: '',
  });

  const toast = useToast();
  const { createProduct } = useProductStore();

  const handleAddProduct = async () => {
    const { success, message } = await createProduct(newProduct);

    if (success) {
      toast({
        title: 'Product Created.',
        description: message,
        isClosable: true,
        status: 'success',
      });
      setNewProduct({ name: '', desc: '', price: '', image: '' });
    } else {
      toast({
        title: 'Product Creation Failed.',
        description: message,
        status: 'error',
        isClosable: true,
      });
    }
  };

  return (
    <Container maxW={'container.sm'}>
      <VStack spacing={8}>
        <Heading as={'h1'} size={'2xl'} textAlign={'center'} mb={8}>
          Create A New Product
        </Heading>
        <Box
          w={'full'}
          bg={useColorModeValue('white', 'gray.800')}
          p={6}
          rounded={'lg'}
          shadow={'md'}
        >
          <VStack spacing={6}>
            <Input
              placeholder="Product Name goes here"
              name="name"
              value={newProduct.name}
              onChange={(e) =>
                setNewProduct({ ...newProduct, name: e.target.value })
              }
            />
            <Input
              placeholder="Product goes here Description"
              name="desc"
              value={newProduct.desc}
              onChange={(e) =>
                setNewProduct({ ...newProduct, desc: e.target.value })
              }
            />
            <Input
              placeholder="Product Price goes here"
              name="price"
              value={newProduct.price}
              onChange={(e) =>
                setNewProduct({ ...newProduct, price: e.target.value })
              }
            />
            <Input
              placeholder="Image URL"
              name="image"
              value={newProduct.image}
              onChange={(e) =>
                setNewProduct({ ...newProduct, image: e.target.value })
              }
            />

            <Button onClick={handleAddProduct}>Create Product</Button>
          </VStack>
        </Box>
      </VStack>
    </Container>
  );
};

export default CreatePage;
