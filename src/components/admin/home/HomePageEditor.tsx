"use client";

import HeroEditor from "./HeroEditor";
import AboutEditor from "./AboutEditor";


export default function HomePageEditor() {
  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <HeroEditor />
      <AboutEditor/>
    </div>
  );
}