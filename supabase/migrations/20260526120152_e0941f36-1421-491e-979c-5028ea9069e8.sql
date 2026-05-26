
-- Tighten public inserts with reasonable length validation
DROP POLICY "Anyone can submit quote" ON public.quote_requests;
CREATE POLICY "Anyone can submit quote" ON public.quote_requests FOR INSERT
  WITH CHECK (
    length(name) BETWEEN 1 AND 200
    AND length(phone) BETWEEN 5 AND 30
    AND (email IS NULL OR length(email) <= 255)
    AND (message IS NULL OR length(message) <= 5000)
  );

DROP POLICY "Anyone can contact" ON public.contact_messages;
CREATE POLICY "Anyone can contact" ON public.contact_messages FOR INSERT
  WITH CHECK (
    length(name) BETWEEN 1 AND 200
    AND length(email) BETWEEN 3 AND 255
    AND length(message) BETWEEN 1 AND 5000
  );

-- Restrict has_role execution
REVOKE EXECUTE ON FUNCTION public.has_role(UUID, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(UUID, app_role) TO authenticated;
