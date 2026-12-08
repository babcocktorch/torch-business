import { ButtonLink, Page, PageIntro } from "@/components/ui";
import { NEWSROOM_URL } from "@/lib/site";

const NotFound = () => (
  <Page>
    <PageIntro kicker="Page not found" title="There's nothing here.">
      <p>
        This is the Business Board&apos;s site. If you were looking for an article,
        it lives on the newsroom at babcocktorch.com.
      </p>
    </PageIntro>
    <div className="flex flex-wrap gap-3">
      <ButtonLink href="/">Business Board home</ButtonLink>
      <ButtonLink href={NEWSROOM_URL} variant="outline">
        Go to babcocktorch.com ↗
      </ButtonLink>
    </div>
  </Page>
);

export default NotFound;
