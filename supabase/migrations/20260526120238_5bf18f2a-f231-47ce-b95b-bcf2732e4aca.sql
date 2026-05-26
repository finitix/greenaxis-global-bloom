
-- Auto-grant admin role for the official admin email on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF NEW.email = 'greenaxisexports@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'user')
    ON CONFLICT (user_id, role) DO NOTHING;
  END IF;
  RETURN NEW;
END; $$;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Seed categories
INSERT INTO public.categories (name, slug, description, display_order) VALUES
('Indoor Plants', 'indoor', 'Premium air-purifying plants for interior spaces', 1),
('Ornamental Plants', 'ornamental', 'Decorative plants for landscaping & gardens', 2),
('Palms', 'palms', 'Statement palms for resorts, villas & avenues', 3),
('Avenue Trees', 'avenue-trees', 'Roadside and boundary trees', 4),
('Flowering Plants', 'flowering', 'Vibrant flowering shrubs and climbers', 5),
('Landscaping Plants', 'landscaping', 'Bulk plants for landscape projects', 6),
('Exotic Plants', 'exotic', 'Rare & imported varieties', 7),
('Fruit Plants', 'fruit', 'Grafted and seedling fruit plants', 8);
