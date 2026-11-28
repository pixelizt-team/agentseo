// Turns database errors into plain-English messages.
export function friendlyError(message: string) {
  if (message.toLowerCase().includes("row-level security")) {
    return "Your email is not on the team list yet. Ask Nithin to add it in Supabase (team_members table).";
  }
  return message;
}
