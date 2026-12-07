import { GithubActivity } from "#/components/GithubActivity";
import { ProfileDetails, ProfileHero } from "#/components/ProfileContent";

export default function ProfilePage() {
  return (
    <article className="grid gap-12 pt-4 sm:gap-14">
      <ProfileHero />
      <ProfileDetails github={<GithubActivity />} />
    </article>
  );
}
