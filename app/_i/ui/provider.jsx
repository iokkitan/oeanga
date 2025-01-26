"use client";

import { ChakraProvider, defaultSystem } from "@chakra-ui/react";

export function Provider(props) {
  return <ChakraProvider {...props} value={defaultSystem}></ChakraProvider>;
}
