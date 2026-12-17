export interface PrenupPhoto {
  id: string;
  caption: string;
  subtitle: string;
  src: string | null;
  slotLabel: string;
  objectPositionClass?: string;
}

export const PRENUP_PHOTOS: PrenupPhoto[] = [
  {
    id: "golden-hour-embrace",
    caption: "Golden Hour Embrace",
    subtitle: "Prenup Photo 1",
    src: "/assets/aistudio/4_fd309cc0.jpg",
    slotLabel: "Golden Hour Embrace",
    objectPositionClass: "object-center",
  },
  {
    id: "walk-through-meadow",
    caption: "A Walk Through the Meadow",
    subtitle: "Prenup Photo 2",
    src: "/assets/aistudio/Whole_body_pic_side_2_8394e793.jpg",
    slotLabel: "A Walk Through the Meadow",
    objectPositionClass: "object-center",
  },
  {
    id: "old-acacia-tree",
    caption: "Under the Old Acacia Tree",
    subtitle: "Prenup Photo 3",
    src: "/assets/aistudio/Invitations_458847b9.jpg",
    slotLabel: "Under the Old Acacia Tree",
    objectPositionClass: "object-[50%_48%]",
  },
  {
    id: "together-forever",
    caption: "Together Forever",
    subtitle: "Prenup Photo 4",
    src: "/assets/aistudio/JECO0548_865debb6.JPG",
    slotLabel: "Together Forever",
    objectPositionClass: "object-[50%_30%]",
  },
  {
    id: "see-you-there",
    caption: "See You There!",
    subtitle: "Prenup Photo 5",
    src: "/assets/aistudio/924044865_1177734875192349_2094538553221058633_n_52ca4c8e.jpg",
    slotLabel: "See You There Banner",
    objectPositionClass: "object-[75%_25%] md:object-[50%_28%]",
  },
];
