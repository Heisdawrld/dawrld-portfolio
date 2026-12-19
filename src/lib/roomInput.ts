/**
 * Shared input channel between the DOM touch controls and the room scene.
 * Values are written by the overlay and consumed inside useFrame.
 */
export const roomInput = {
  moveX: 0,
  moveY: 0,
  lookX: 0,
  lookY: 0,
};

export function resetRoomInput() {
  roomInput.moveX = 0;
  roomInput.moveY = 0;
  roomInput.lookX = 0;
  roomInput.lookY = 0;
}
