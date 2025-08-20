import { formatDistanceToNow } from "date-fns";

// export default function getTimeAgo(dateString, isOdate = false) {
//   try {
//     const date = isOdate ? new Date(dateString) : new Date(Date.parse(dateString));
//     if (isNaN(date)) return "Invalid date";

//     return formatDistanceToNow(date, { addSuffix: true });
//   } catch (error) {
//     console.error("getTimeAgo error:", error);
//     return "Invalid date";
//   }
// }




export default function getTimeAgo(dateString, isOdate = false) {
  try {
    const date = isOdate ? new Date(dateString) : new Date(Date.parse(dateString));
    if (isNaN(date)) return "Invalid date";

    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds}s ago`;

    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;

    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours}h ago`;

    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays}d ago`;
  } catch (error) {
    console.error("getTimeAgo error:", error);
    return "Invalid date";
  }
}

