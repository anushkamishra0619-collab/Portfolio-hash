import { useEffect, useState } from "react";

export default function useTyping(words, speed = 90, pause = 1400) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [del, setDel] = useState(false);

  useEffect(() => {
    const w = words[i];
    let t;
    if (!del && text === w) t = setTimeout(() => setDel(true), pause);
    else if (del && text === "") {
      t = setTimeout(() => {
        setDel(false);
        setI((i + 1) % words.length);
      }, speed);
    }
    else t = setTimeout(() => setText(w.slice(0, text.length + (del ? -1 : 1))), del ? speed / 2 : speed);
    return () => clearTimeout(t);
  }, [text, del, i, words, speed, pause]);

  return text;
}