// Object registry: name → component (scenes name their object; style.md §6).
import type React from 'react';
import {BookButton, CommentBubble, ObjProps, PageClose, PhoneOpen, SiteLayers} from './index';
import {CinemaPhone, ContactCards, PhoneSphere, SameSites, ShareSend, ShotByShot, StaticPage, TrustBadge} from './more';

export const OBJECTS: Record<string, React.FC<ObjProps>> = {
	phoneOpen: PhoneOpen,
	cinemaPhone: CinemaPhone,
	sameSites: SameSites,
	staticPage: StaticPage,
	pageClose: PageClose,
	siteLayers: SiteLayers,
	shotByShot: ShotByShot,
	contactCards: ContactCards,
	bookButton: BookButton,
	trustBadge: TrustBadge,
	phoneSphere: PhoneSphere,
	commentBubble: CommentBubble,
	shareSend: ShareSend,
};
