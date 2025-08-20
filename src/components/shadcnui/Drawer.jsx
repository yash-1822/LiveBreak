import { Drawer } from 'vaul';
import {MdClose} from "react-icons/md";

export default function VaulDrawer({ title, open, onOpenChange, children }) {
  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/40 " />
        <Drawer.Content className="bg-gray-100 dark:bg-gray-800 z-50 min-h-[40vh] max-h-[70vh] md:h-[100vh] md:w-[45vw] md:top-0 fixed bottom-0 left-0 md:right-none right-0 outline-none">
          <div className="flex flex-col">
            {/* Header */}
            <div className="flex p-2 bg-black/70 flex-row dark:bg-gray-900 dark:text-white text-white justify-around items-center">
              <h2 className="text-sm font-semibold">{title}</h2>
              <button
                onClick={() => onOpenChange(false)}
                className="px-4 py-2 rounded-md"
              >
                <MdClose />
              </button>
            </div>

            {/* Content */}
            <div className=" dark:text-gray-400">{children}</div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
