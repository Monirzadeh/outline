import { TeamPreference } from "@shared/types";
import { Team, User, OAuthAuthentication } from "@server/models";
import { allow } from "./cancan";
import { and, isTeamModel } from "./utils";

allow(User, "listOAuthAuthentications", Team, (actor, team) =>
  and(
    isTeamModel(actor, team),
    actor.isAdmin ||
      !!team?.getPreference(TeamPreference.MembersCanViewSettings)
  )
);

allow(
  User,
  ["read", "delete"],
  OAuthAuthentication,
  (actor, oauthAuthentication) =>
    and(
      actor?.id === oauthAuthentication?.userId,
      actor.isAdmin ||
        !!actor.team?.getPreference(TeamPreference.MembersCanViewSettings)
    )
);
