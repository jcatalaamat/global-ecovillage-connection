import { format, formatDistanceToNow } from "date-fns";

export function formatDate(date: string | Date) {
  return format(new Date(date), "MMM d, yyyy");
}

export function formatDateRelative(date: string | Date) {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

export function formatRating(rating: number) {
  return rating.toFixed(1);
}
