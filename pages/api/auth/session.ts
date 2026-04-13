import type { NextApiRequest, NextApiResponse } from "next";

interface SessionResponse {
  authenticated: boolean;
  user?: {
    id: string;
    username: string;
  };
}

export default function handler(req: NextApiRequest, res: NextApiResponse<SessionResponse>) {
  // Placeholder: validate the Bearer token from the Authorization header.
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) {
    return res.status(200).json({ authenticated: false });
  }
  // In production, verify the JWT here.
  return res.status(200).json({ authenticated: true });
}
