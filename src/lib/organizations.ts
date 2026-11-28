import {
  organizations as initialOrganizations,
  type Organization,
  type OrganizationStatus,
} from "@/lib/mock-data/organizations";

const STORAGE_KEY = "tasker-organizations";

function getStoredOrganizations(): Organization[] {
  if (typeof window === "undefined") {
    return initialOrganizations;
  }

  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialOrganizations));
    return initialOrganizations;
  }

  try {
    const organizations = JSON.parse(stored) as Organization[];

    if (
      !Array.isArray(organizations) ||
      organizations.length === 0 ||
      !organizations.some((organization) => organization.id === 1)
    ) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialOrganizations));
      return initialOrganizations;
    }

    return organizations;
  } catch {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialOrganizations));
    return initialOrganizations;
  }
}

function saveOrganizations(organizations: Organization[]) {
  if (typeof window === "undefined") {
    return;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(organizations));
}

export function getOrganizations(): Organization[] {
  return getStoredOrganizations();
}

export function getOrganization(id: number): Organization | null {
  return (
    getStoredOrganizations().find((organization) => organization.id === id) ??
    null
  );
}

export function createOrganization(
  data: Omit<Organization, "id" | "users" | "status" | "created">
): Organization {
  const currentOrganizations = getStoredOrganizations();

  const newOrganization: Organization = {
    ...data,
    id:
      currentOrganizations.length > 0
        ? Math.max(...currentOrganizations.map((o) => o.id)) + 1
        : 1,
    users: 1,
    status: "Pending",
    created: new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
  };

  saveOrganizations([...currentOrganizations, newOrganization]);

  return newOrganization;
}

export function updateOrganization(
  id: number,
  data: Partial<Omit<Organization, "id">>
): Organization | null {
  const currentOrganizations = getStoredOrganizations();

  const organizationIndex = currentOrganizations.findIndex(
    (o) => o.id === id
  );

  if (organizationIndex === -1) {
    return null;
  }

  const updatedOrganization: Organization = {
    ...currentOrganizations[organizationIndex],
    ...data,
  };

  const updatedOrganizations = [...currentOrganizations];
  updatedOrganizations[organizationIndex] = updatedOrganization;

  saveOrganizations(updatedOrganizations);

  return updatedOrganization;
}

export function updateOrganizationStatus(
  id: number,
  status: OrganizationStatus
) {
  const currentOrganizations = getStoredOrganizations();

  const updatedOrganizations = currentOrganizations.map((organization) =>
    organization.id === id ? { ...organization, status } : organization
  );

  saveOrganizations(updatedOrganizations);
}

export function deleteOrganization(id: number) {
  const currentOrganizations = getStoredOrganizations();

  const updatedOrganizations = currentOrganizations.filter(
    (organization) => organization.id !== id
  );

  saveOrganizations(updatedOrganizations);
}

export function assignAdminToOrganization(
  organizationId: number,
  adminUserId: number,
  adminName: string,
  adminEmail: string
): Organization | null {
  const organization = getOrganization(organizationId);

  if (!organization) {
    return null;
  }

  return updateOrganization(organizationId, {
    admin: adminName,
    adminEmail: adminEmail,
    email: adminEmail,
    users: (organization.users ?? 0) + 1,
  });
}
