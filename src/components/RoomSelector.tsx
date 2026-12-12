import React from "react";
import { Check } from "lucide-react";
import { ROOM_TYPES } from "../data/interiorData";
import { RoomTypeId } from "../types/interior";
import { RoomBadgeIllustration } from "./InteriorIllustrations";

interface RoomSelectorProps {
  selectedRoomId: RoomTypeId;
  onSelectRoom: (id: RoomTypeId) => void;
}

export const RoomSelector: React.FC<RoomSelectorProps> = ({
  selectedRoomId,
  onSelectRoom,
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-display text-lg sm:text-xl font-bold text-[#33343A]">
          2. Выберите тип помещения
        </h3>
        <p className="text-sm text-[#33343A]/70">
          AI подберёт мебель и функциональное зонирование под назначение комнаты
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {ROOM_TYPES.map((room) => {
          const isSelected = room.id === selectedRoomId;
          return (
            <button
              key={room.id}
              type="button"
              onClick={() => onSelectRoom(room.id)}
              aria-pressed={isSelected}
              className={`group relative text-left rounded-2xl p-3.5 sm:p-4 border transition-all cursor-pointer flex items-start gap-3 min-h-[76px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#33343A] ${
                isSelected
                  ? "bg-[#DCE9DF] border-[#33343A] shadow-sm"
                  : "bg-[#FAF9F5] border-[#33343A]/10 hover:border-[#33343A]/35 hover:bg-[#DCE9DF]/30"
              }`}
            >
              <div className="shrink-0 mt-0.5">
                <RoomBadgeIllustration roomId={room.id} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-[#33343A] leading-snug pr-5">
                  {room.name}
                </p>
                <p className="text-xs text-[#33343A]/65 mt-0.5 leading-snug line-clamp-2">
                  {room.shortHint}
                </p>
              </div>

              {isSelected && (
                <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#33343A] text-[#FAF9F5] flex items-center justify-center">
                  <Check className="w-3 h-3" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
