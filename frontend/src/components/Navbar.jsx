import {
  Container,
  Text,
  Flex,
  HStack,
  Button,
  useColorMode,
  useColorModeValue,
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';
import { CiSquarePlus } from 'react-icons/ci';
import { IoMoon } from 'react-icons/io5';
import { LuSun } from 'react-icons/lu';

const Navbar = () => {
  const { colorMode, toggleColorMode } = useColorMode();
  return (
    <Container
      maxW={'100vw'}
          px={4}
          p={1.5}
      bg={useColorModeValue('purple.100', 'purple.900')}
    >
      <Flex
        h={16}
        alignItems={'center'}
        justifyContent={'space-between'}
        flexDir={{ base: 'column', sm: 'row' }}
      >
        <Text
          fontSize={{ base: '22', sm: '28' }}
          bgGradient="linear(to-r, #7928CA, #4236c9ff)"
          bgClip="text"
          textTransform={'uppercase'}
          textAlign={'center'}
          fontWeight={'bold'}
        >
          <Link to={'/'}>Product Store 🛒</Link>
        </Text>
        <HStack spacing={2} alignItems={'center'}>
          <Link to={'/create'}>
            <Button>
              <CiSquarePlus fontSize={20}></CiSquarePlus>
            </Button>
          </Link>
          <Button onClick={toggleColorMode}>
            {colorMode === 'light' ? <IoMoon /> : <LuSun size="20" />}
          </Button>
        </HStack>
      </Flex>
    </Container>
  );
};

export default Navbar;
