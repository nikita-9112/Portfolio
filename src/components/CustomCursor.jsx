
import { useEffect, useRef, useState } from "react";

export default function CustomCursor({ loading = false }) {
  const [position, setPosition] = useState({
    x: -200,
    y: -200,
  });

  const [cursorState, setCursorState] = useState("normal");

  const idleTimer = useRef(null);
  const clickTimer = useRef(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const resetIdleTimer = () => {
      clearTimeout(idleTimer.current);

      idleTimer.current = setTimeout(() => {
        setCursorState("idle");
      }, 2000);
    };

    const handleMouseMove = (event) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });

      const target = document.elementFromPoint(
        event.clientX,
        event.clientY
      );

      if (target?.closest("button, a, [role='button']")) {
        setCursorState("hover");
      } else {
        setCursorState("normal");
      }

      resetIdleTimer();
    };

    const handleMouseDown = () => {
      clearTimeout(clickTimer.current);
      setCursorState("click");

      clickTimer.current = setTimeout(() => {
        setCursorState("normal");
      }, 650);
    };

    const handleMouseUp = () => {
      clearTimeout(clickTimer.current);
      setCursorState("normal");
    };

    const handleMouseLeave = () => {
      setPosition({
        x: -200,
        y: -200,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    document.addEventListener("mouseleave", handleMouseLeave);

    resetIdleTimer();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);

      document.removeEventListener("mouseleave", handleMouseLeave);

      clearTimeout(idleTimer.current);
      clearTimeout(clickTimer.current);
    };
  }, []);

  const images = {
    normal: "/cursor.png",
    idle: "/idel.png",
    hover: "/onHover.png",
    click: "/onClick.png",
    loading: "/loding.png",
  };

  const currentState = loading ? "loading" : cursorState;

  return (
    <div
      className="custom-cursor"
      style={{
        left: position.x,
        top: position.y,
      }}
    >
      <img
        src={images[currentState]}
        alt=""
        draggable="false"
      />
    </div>
  );
}
