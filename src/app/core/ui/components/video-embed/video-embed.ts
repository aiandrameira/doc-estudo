import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";

/** Vídeo do YouTube que só carrega ao tocar (economiza dados no celular). */
@Component({
    selector: "app-video-embed",
    template: `
        <figure class="flex flex-col gap-2">
            <div class="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-black">
                @if (started()) {
                    <iframe
                        class="absolute inset-0 h-full w-full"
                        [src]="embedUrl()"
                        [title]="title()"
                        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                        allowfullscreen
                        referrerpolicy="strict-origin-when-cross-origin"
                    ></iframe>
                } @else {
                    <button type="button" class="group absolute inset-0 h-full w-full" [attr.aria-label]="'Assistir: ' + title()" (click)="started.set(true)">
                        <img [src]="thumbnail()" alt="" class="h-full w-full object-cover opacity-80 transition-opacity group-hover:opacity-100" loading="lazy" />
                        <span class="absolute inset-0 flex items-center justify-center">
                            <span class="flex h-16 w-16 items-center justify-center rounded-full bg-red-600 text-white shadow-lg">
                                <i class="ri-play-fill text-4xl" aria-hidden="true"></i>
                            </span>
                        </span>
                    </button>
                }
            </div>
            <figcaption class="text-sm">
                <strong class="text-primary">{{ title() }}</strong>
                @if (source()) {
                    <span class="text-muted-foreground"> · {{ source() }}</span>
                }
            </figcaption>
        </figure>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
    host: { class: "block" },
})
export class AppVideoEmbed {
    #sanitizer = inject(DomSanitizer);

    readonly videoId = input.required<string>();
    readonly title = input.required<string>();
    readonly source = input<string>("");

    protected readonly started = signal(false);
    protected readonly thumbnail = computed(() => `https://i.ytimg.com/vi/${this.videoId()}/hqdefault.jpg`);
    protected readonly embedUrl = computed(() =>
        this.#sanitizer.bypassSecurityTrustResourceUrl(`https://www.youtube-nocookie.com/embed/${encodeURIComponent(this.videoId())}?autoplay=1&rel=0`),
    );
}
