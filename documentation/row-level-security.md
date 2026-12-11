# Row-level security (RLS) — proposed enterprise deployment

**Status: design only — not implemented or tested in the current PBIX.** The project is a synthetic-data Power BI Desktop portfolio and is not published to Power BI Service or Power BI Report Server. The owner intentionally excludes RLS from the current report. Power BI Desktop does support defining and simulating roles before publishing; the choice to defer implementation is a project scope decision, not a Desktop limitation.

## Objective

Provide one centrally governed semantic model with data access restricted to each user's authorized branch or regional scope. The access rule is enforced by the semantic model, rather than a report slicer, a hidden page, HTML/CSS or JavaScript.

## Proposed access policy

| Audience | Authorized data |
| --- | --- |
| Executive management | All authorized branches across the three provinces |
| Regional management | Branches within assigned province(s) |
| Branch management | Assigned branch(es) only |
| Unmapped user | No authorized rows (deny by default) |

These are proposed business roles, not existing Power BI roles or real user accounts.

## Recommended dynamic RLS pattern

Add a proposed access mapping table named SecurityUserBranch with UserUPN and BranchID, one unique row per authorized user–branch pair. Expand regional and executive entitlements to explicit branch IDs in a controlled process. Use a dedicated dynamic role, e.g. BranchAccess, and normalized UPN values from the identity provider. The table is not part of the current 13-table model.

Illustrative role filter on DimBranch for an Import model, using a disconnected entitlement table (no bidirectional security relationship required for this specific pattern):

```dax
VAR _User = USERPRINCIPALNAME()
VAR _Branch = DimBranch[BranchID]
RETURN
    NOT ISBLANK ( _Branch )
        && COUNTROWS (
            FILTER (
                SecurityUserBranch,
                SecurityUserBranch[UserUPN] = _User
                    && SecurityUserBranch[BranchID] = _Branch
            )
        ) > 0
```

Also restrict the entitlement table itself with a role filter: SecurityUserBranch[UserUPN] = USERPRINCIPALNAME(). Verify data types and identity matching. This example is a proposed, untested role expression, not code included in the actual PBIX. For DirectQuery, check supported RLS expressions and use a supported relationship-based design if required.

```mermaid
flowchart TD
    A["Signed-in Viewer / UPN"] --> B["SecurityUserBranch / authorized branch IDs"]
    B --> C["Dynamic RLS predicate on DimBranch"]
    C --> D["Authorized detailed and monthly fact rows"]
    D --> E["DAX calculations and report visuals"]
```

The flow is conceptual: propagation to every relevant fact and dimension must be verified. A branch predicate alone does not guarantee customer-table protection. Decide whether customer visibility is based on home branch or servicing branch; restrict DimCustomer and any fact without a valid branch security path using a tested policy. Avoid inadvertently intersecting two inconsistent scopes. Shared lookup tables may remain visible unless separate restrictions are required. Verify all seven facts, not just those covered by the selected DAX examples.

## Deployment workflow

1. Confirm grain, active relationships and intended security paths. Define the role in Power BI Desktop under Modeling → Manage roles and validate with View as.
2. Load governed, least-privilege entitlements; test unmapped and multi-branch identities.
3. Publish only after privacy review to a restricted Power BI Service workspace.
4. Assign authorized users or supported identity groups to the semantic model role. Give consumers Viewer-level access, not editing roles.
5. Test with actual authorized and unauthorized Viewer identities, including custom visuals, drill-through and exports as permitted. Record expected and actual results.
6. Review access mappings periodically, revoke outdated grants and audit access changes.

RLS applies to consumers with Viewer permissions, not workspace Admin/Member/Contributor roles. Multiple role memberships combine permitted rows, so do not assign a broad role alongside a restrictive one. A PBIX or raw Excel download is not protected by service RLS. GitHub access control is separate. Report hiding and client-side filtering are not security boundaries. DAX REMOVEFILTERS/ALL cannot override semantic-model RLS; however, disconnected data and unprotected tables still need review. HTML data attributes must contain only data already authorized by the model.

## Acceptance test matrix (planned)

| Scenario | Expected result |
| --- | --- |
| Executive with explicitly granted all branches | All granted provinces and branches |
| Ontario manager | Ontario grants only; other province facts and sensitive labels blocked as specified |
| Branch manager | Assigned branch records only |
| User with two assigned branches | Union of those two grants, no unrelated branches |
| Unmapped user | No authorized business rows |
| Restricted user clears slicers / changes month | Same authorized branch scope |
| Restricted user opens tooltips, local JS drill-down and exports | No unauthorized data serialized or exposed |
| Customer dimension and each monthly fact | Correct authorized scope, including no orphan or bypass path |
| Workspace editor role | Not a valid test of Viewer RLS; restrict administrative access separately |

No security test has been performed and no implementation compliance is claimed.

## References

- [Microsoft Learn — Row-level security with Power BI](https://learn.microsoft.com/power-bi/service-admin-rls)
- [Microsoft Learn — RLS design guidance](https://learn.microsoft.com/power-bi/guidance/rls-guidance)

[Semantic model](data-model.md) · [Refresh and deployment guide](refresh-guide.md)
