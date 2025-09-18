import Link from "next/link";
import { useState } from "react";
import { navVariants } from "@/motion";
import { TextHover } from "@/animation";
import { navbarItems } from "@/constants";
import { useMotionValueEvent, useScroll, motion } from "framer-motion";
import MobileNav from "./MobileNav";

export default function Navbar() {
	const [hidden, setHidden] = useState(false);
	const { scrollY } = useScroll();

	useMotionValueEvent(scrollY, "change", (latest) => {
		const previous = scrollY.getPrevious();
		if (previous && latest > previous) {
			setHidden(true);
		} else {
			setHidden(false);
		}
	});

	return (
		<>
			<motion.nav
				variants={navVariants}
				className="w-full h-[8vh] padding-x fixed top-0 left-0 z-50 backdrop-blur-[7px] flex items-center justify-between sm:hidden xm:hidden md:hidden"
				animate={hidden ? "hidden" : "vissible"}>
				<div className="w-[50%]">
					<Link href="/" className="inline-flex items-center gap-2">
						<img
							src="https://cdn.builder.io/api/v1/image/assets%2F7ccccf8ecb9046a4b4c4b3ebc6936bea%2F7a3043409fd846babc7af11a9a7e5e51?format=webp&width=240"
							alt="ICOM TELECOM"
							className="h-14 w-auto object-contain"
						/>
					</Link>
				</div>
				<div className="flex gap-x-[20px] w-[50%]">
					{navbarItems.map((item) => (
						<Link
  key={item.id}
className={`w-fit paragraph font-medium font-NeueMontreal text-white hover:text-gray-300 capitalize flex flex-col ${
  item.id === 5 && "ml-auto"
}`}


  href={item.href}
>
  <TextHover
    titile1={item.title}
    titile2={item.title}
  />
</Link>

					))}
				</div>
			</motion.nav>
			<MobileNav />
		</>
	);
}
