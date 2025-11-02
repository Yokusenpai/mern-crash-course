import {
  Container,
  Grid,
  GridItem,
  SimpleGrid,
  Text,
  VStack,
} from '@chakra-ui/react';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/product';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const { fetchProducts, products } = useProductStore();

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <Container maxW="container.xl" py={12}>
      <VStack spacing={8}>
        <Text
          fontSize={{ base: '30', sm: '25' }}
          bgGradient="linear(to-r, #7928CA, #4236c9ff)"
          bgClip="text"
          textTransform={'uppercase'}
          textAlign={'center'}
          fontWeight={'bold'}
        >
          Current Products{' '}
        </Text>

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={10} w="full">
          {products.length > 0 ? (
            products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))
          ) : (
            <Text
              fontSize="xl"
              textAlign="center"
              fontWeight="bold"
              color="gray.500"
            >
              No Products found.😴
              <Link to={'/create'}>
                <Text
                  as="span"
                  color="purple.500"
                  _hover={{ textDecoration: 'underline' }}
                >
                  Create one
                </Text>
              </Link>
            </Text>
          )}
        </SimpleGrid>
      </VStack>
    </Container>
  );
};

export default HomePage;
