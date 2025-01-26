"use client";

import {
  Box,
  HStack,
  Button,
  Center,
  IconButton,
  Icon,
} from "@chakra-ui/react";
import * as React from "react";
import { FaCross } from "react-icons/fa6";
import { Rnd } from "react-rnd";

export const ItemTypes = {
  IMAGE: "image",
  TEXT: "text",
};

export function DraggableComponent({ id, type, x, y, width, height }) {
  const { updateComp, removeComp } = React.useContext(CanvasPlaygroundContext);
  // <IconButton
  //         pos="absolute"
  //         top={0}
  //         right="100%"
  //         variant="ghost"
  //         colorScheme="black"
  //         icon={<Icon as={FaCross} />}
  //         onClick={() => removeComp(id)}
  //       />
  return (
    <Rnd
      style={{
        border: "1px solid black",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      size={{ width, height }}
      position={{ x, y }}
      onDragStop={(e, d) => {
        updateComp(id, {
          x: d.x,
          y: d.y,
        });
      }}
      onResizeStop={(e, direction, ref, delta, position) => {
        updateComp(id, {
          width: parseInt(ref.style.width, 10),
          height: parseInt(ref.style.height, 10),
        });
      }}
    >
      {type} - ({x}, {y}) - {width} by{height}
    </Rnd>
  );
}

const CanvasPlaygroundContext = React.createContext({
  updateComp: undefined,
  removeComp: undefined,
});

export function CanvasPlayground() {
  const [compList, setCompList] = React.useState([
    {
      id: 1,
      type: ItemTypes.IMAGE,
      x: 10,
      y: 10,
      width: 100,
      height: 100,
    },
  ]);
  function addComp({
    target: {
      dataset: { type },
    },
  }) {
    const id = compList.length + 1;
    setCompList((it) => [
      ...it,
      { id, type, x: 10, y: 10, width: 100, height: 100 },
    ]);
  }
  const context = React.useMemo(
    () => ({
      updateComp(id, props) {
        setCompList((it) =>
          it.map((comp) => (comp.id === id ? { ...comp, ...props } : comp))
        );
      },
      removeComp(id) {
        setCompList((it) => it.filter((comp) => comp.id !== id));
      },
    }),
    [setCompList]
  );
  return (
    <React.Fragment>
      <HStack w="full">
        <Button onClick={addComp} data-type="image">
          Add Image
        </Button>
        <Button onClick={addComp} data-type="text">
          Add Text
        </Button>
      </HStack>
      <CanvasPlaygroundContext value={context}>
        <Box borderWidth={2}>
          <Box w="1200px" h="630px">
            {compList.map((comp) => (
              <DraggableComponent key={comp.id} {...comp} />
            ))}
          </Box>
        </Box>
      </CanvasPlaygroundContext>
    </React.Fragment>
  );
}
