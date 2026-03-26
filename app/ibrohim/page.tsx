import type { Metadata } from "next";
import IbrohimPage from "../_components/IbrohimPage";

export const metadata: Metadata = {
  title: "Ibrohim",
  description: "Ibrohim profile page",
};

export default function Page() {
  return <IbrohimPage />;
}
