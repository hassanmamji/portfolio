// A faithful miniature of the CHAT-APP interface, drawn with HTML and CSS (no image file needed).
// The messages are the bot replies written in the project's own server code.
export default function ChatPreview() {
  return (
    <div className="flex h-full min-h-[14rem] w-full flex-col bg-white text-left font-sans" aria-label="Chat app preview" role="img">
      <div className="bg-[#2563eb] px-4 py-2.5 text-center text-xs font-bold text-white sm:text-sm">Real-Time Chat</div>

      <div className="flex flex-1 flex-col gap-2 overflow-hidden bg-white p-3 text-[10px] leading-snug text-black sm:text-[11px]">
        <div className="max-w-[78%] self-end rounded-lg bg-[#e5e7eb] px-2.5 py-1.5">
          <b>You:</b> react kya hai?
        </div>
        <div className="max-w-[88%] self-start rounded-lg bg-[#dbeafe] px-2.5 py-1.5">
          <b>Bot:</b> React ek JavaScript library hai jo UI banane ke liye use hoti hai. Isme components, state aur props ka concept hota hai.
        </div>
        <div className="max-w-[78%] self-end rounded-lg bg-[#e5e7eb] px-2.5 py-1.5">
          <b>You:</b> chat app ka matlab?
        </div>
        <div className="max-w-[88%] self-start rounded-lg bg-[#dbeafe] px-2.5 py-1.5">
          <b>Bot:</b> Chat app ek real-time application hoti hai jo Socket.io ya WebSockets ke through users ko instantly message send aur receive karne deti hai.
        </div>
      </div>

      <div className="flex border-t border-[#e5e7eb] text-[10px] sm:text-[11px]">
        <span className="flex-1 px-3 py-2 text-[#9ca3af]">Type a message...</span>
        <span className="bg-[#2563eb] px-4 py-2 font-medium text-white">Send</span>
      </div>
    </div>
  );
}