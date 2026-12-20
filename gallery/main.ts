import { mount } from "svelte";
import "@stdlogits/logprob/logprob.css";
import { setTranslator } from "@stdlogits/logprob";
import { translator } from "./translator.svelte";
import Gallery from "./Gallery.svelte";

// A product that translates installs its translator once, before it mounts.
setTranslator(translator);
mount(Gallery, { target: document.getElementById("app")! });
