"use client";

type ToggleButtonProps = {
  id: number;
  completed: boolean;
};

export function ToggleButton({ id, completed }: ToggleButtonProps) {
  return (
    <button onClick={() => console.log(id)}>
      {completed ? "未完了にする" : "完了にする"}
    </button>
  );
}