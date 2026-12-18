<script lang="ts">

    import github from '$lib/assets/github.svg';
    import linkedin from '$lib/assets/linkedin.svg';
    import anilist from '$lib/assets/anilist.svg';
    import git_branch from '$lib/assets/git-branch.svg';
    import monkeytype from '$lib/assets/monkeytype.svg';
    import typegg from '$lib/assets/typegg.svg';

    import { getTypeGGUsername, getMonkeytypeUsername } from '$lib/state/typing-usernames.svelte';

    import { pageIn, pageOut } from '$lib/utils.svelte';
    import { page } from '$app/state';


    const externalResources = [
        { img: github, url: "https://github.com/gianpena", alt: "GitHub" },
        { img: linkedin, url: "https://www.linkedin.com/in/gian-pena", alt: "LinkedIn" },
        { img: anilist, url: "https://anilist.co/user/gian", alt: "AniList" }
    ];

    const pages = [
        { title: "Home", path: "/" },
        { title: "Speedtyping", path: "/speedtyping" },
        { title: "Competitive Programming", path: "/competitive-programming" },
        { title: "Résumé", path: "/resume" }
    ];

    let typing_icons: { img: string, username: string, url: string }[] = $derived([
        { img: monkeytype, username: getMonkeytypeUsername(), url: "https://monkeytype.com/profile" },
        { img: typegg, username: getTypeGGUsername(), url: "https://typegg.io/user" }
    ]);

    let { hash }: { hash: string } = $props();

</script>

<nav class="md:w-48 shrink-0 text-[16pt] flex flex-col gap-4">
    <span>Pages</span>
    <div class="flex flex-col">
        {#each pages as page (page.title)}
            <a href={page.path} class="hover:opacity-50 transition-opacity text-white no-underline">{page.title}</a>
        {/each}
    </div>
    <div class="flex flex-row gap-[20px]">
        {#each externalResources as {url, img, alt} (url)}
            <a href={url}>
                <img src={img} alt={alt} class="rounded-md w-6 h-6 hover:opacity-50 transition-opacity" />
            </a>
        {/each}
    </div>
    {#if page.url.pathname === '/speedtyping' && typing_icons.every(entry => entry.username.length > 0)}
        <div in:pageIn out:pageOut class="flex flex-row gap-[20px]">
            {#each typing_icons as { img, username, url }}
                {const WHOLE_URL = `${url}/${username}`}
                <a href={WHOLE_URL}>
                    <img src={img} alt={WHOLE_URL} class="rounded-md w-6 h-6 hover:opacity-50 transition-opacity">
                </a>
            {/each}
        </div>
    {/if}
    <a href="https://github.com/gianpena/site" class="mt-auto flex flex-row items-center gap-[10px] hover:opacity-50 transition-opacity font-mono text-sm">
        <img src={git_branch} alt="My website's GitHub page" class="w-3 h-3"/>
        <span>{hash}</span>
    </a>
</nav>