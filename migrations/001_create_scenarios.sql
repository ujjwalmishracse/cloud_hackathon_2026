CREATE TABLE scenarios (
  id uuid PRIMARY KEY,
  scenario_name text NOT NULL CHECK (char_length(scenario_name) BETWEEN 1 AND 120),
  users integer NOT NULL CHECK (users > 0),
  storage_gb numeric NOT NULL CHECK (storage_gb >= 0),
  data_transfer_gb numeric NOT NULL CHECK (data_transfer_gb >= 0),
  os_control_required boolean NOT NULL,
  campus_data_required boolean NOT NULL,
  traffic_curve jsonb NOT NULL CHECK (jsonb_typeof(traffic_curve) = 'array' AND jsonb_array_length(traffic_curve) = 24),
  hosting_preference text NOT NULL CHECK (hosting_preference IN ('managed', 'subscription')),
  shared_organizations boolean NOT NULL DEFAULT false,
  recommended_service_model text NOT NULL CHECK (recommended_service_model IN ('IaaS', 'PaaS', 'SaaS')),
  recommended_deployment_model text NOT NULL CHECK (recommended_deployment_model IN ('Public', 'Private', 'Hybrid', 'Community')),
  recommendation_reason text NOT NULL,
  cost_breakdown jsonb NOT NULL,
  elasticity_results jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX scenarios_created_at_idx ON scenarios (created_at DESC);
