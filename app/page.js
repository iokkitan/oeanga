import { Box, Center, Image, VStack } from "@chakra-ui/react";
import * as React from "react";

import { CanvasPlayground } from "./CanvasPlayground";

const TEST_SLUG_LIST = [
  {
    image: "https://chhoe.taigi.info/images/logo@2x.png",
    title: "Hello",
    text: "aaa",
  },
  {
    image: "https://chhoe.taigi.info/images/logo@2x.png",
    title: "",
    text: ``,
  },
  {
    image: "https://chhoe.taigi.info/images/logo@2x.png",
    title: "góa",
    text: `
    解說(漢羅)  第一人稱。
    例(漢羅)  góa kah你無kah伊來往。
    例(日文)	我與你無與伊來往[góa kap lí bô kap i lâi óng]＝私[わたし]と汝[あなた]は彼[かれ]と往来[いきき]をしない。
`,
  },
  {
    image: "https://chhoe.taigi.info/images/logo@2x.png",
    title: "siⁿ 生",
    text: `
解說(漢羅)
(1) 出生。
(2) 長出。
(3) 事件等ê發生。
(4) 人生。
(5) 生日。

例(漢羅)	
(1) ∼kiáⁿ；∼卵；∼母；∼利息。
(2) ∼枝；∼粒仔；∼phú；∼sian；∼蟲；今年柑仔bē ∼；溝仔∼水。
(3) ∼問題；∼禍。
(4) 在∼；∼前；放∼；∼人＝活teh ê人。
(5) 做∼日；天公∼；觀音媽∼。
    `,
  },
  {
    image: "https://chhoe.taigi.info/images/logo@2x.png",
    title: "Êng 榮",
    text: `
解說(白話字)  chhiū-miâ, ngô͘-tông chhâ; chhù ê chit; hó-khòaⁿ, súi, êng-kng, êng-hôa.
解說(漢羅)  樹名, 梧桐 柴; 厝 ê 脊; 好看, 媠, 榮光, 榮華.
    `,
  },
  {
    image: "https://chhoe.taigi.info/images/logo@2x.png",
    title: "chháu-á-kóe 草仔粿",
    text: `解說(中文)、例(台文/白話字)  【名】糯米製成的粿類食品。外皮以「粿粞」(kóe-chhè)加入艾草或鼠麴草揉成，內包乾蘿蔔絲等，以手塑形成手掌大小，外墊黃槿葉或月桃葉等，再以蒸籠蒸熟。常做為農曆七月普渡或清明掃墓時的供品。`,
  },
].map((it) => encodeURIComponent(new URLSearchParams(it)));

export default function Home() {
  const slug = TEST_SLUG_LIST[TEST_SLUG_LIST.length - 1];
  return (
    <VStack spaceY={4} align="center" py={10} px={5}>
      <Box h="319px" borderWidth="2px" bg="gray.100">
        <Box
          w="1200px"
          h="630px"
          transform="scale(0.5)"
          transformOrigin="top left"
        >
          <Image src={`/api/og/${slug}?q=${Date.now()}`} />
        </Box>
      </Box>
      <CanvasPlayground />
    </VStack>
  );
}
