-- What Joey is waiting for in a bot conversation, so the next message can be read as an answer:
-- 'offer_human' = Joey asked "Would you like me to connect you with someone from HR?"
-- 'check'       = Joey asked a clarifying question after an ambiguous message
ALTER TABLE conversations
  ADD COLUMN agent_pending text CHECK (agent_pending IN ('offer_human', 'check'));
