import { EMPTY_STATE_MESSAGE } from "../constants.js"

export function EmptyState({ onAddNew, columnId }) {
    return (
        <div className="text-center py-8 px-4">
            <div className="text-4xl mb-4">
                {EMPTY_STATE_MESSAGE.icon}
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                {EMPTY_STATE_MESSAGE.title}
            </h3>
            <p className="text-sm text-gray-600 mb-4">
                {EMPTY_STATE_MESSAGE.description}
            </p>
            <button
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md text-sm font-medium cursor-pointer transition-all"
                onClick={() => onAddNew?.(columnId)}
            >
                Add your first todo
            </button>
        </div>
    )
}