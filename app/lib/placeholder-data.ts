import { Post, Timeline } from "./definitions";

export const users = [
    {
        id: 'abc123',
        date_created: '2016-11-30T00:00:00Z',
        email: 'janedoe@proton.me',
        username: 'jd1990',
        password_hash: 'a1b2c3d4e5f6',
        display_name: 'janedoe',
    },
]

export const timelines: Timeline[] = [
    {
        id: '0',
        user_id: 'abc123',
        date_created: '2026-12-01T00:00:00Z',
        title: 'Main',
        description: 'This is my timeline.',
        sort_order: 0,
    },
    {
        id: '1',
        user_id: 'abc123',
        date_created: '2026-12-01T10:00:00Z',
        title: 'Formation of the United States of America',
        description: 'A timeline of when each state of the USA was founded.',
        sort_order: 1,
    },
    {
        id: '2',
        user_id: 'abc123',
        date_created: '2026-12-01T05:00:00Z',
        title: 'Final Fantasy XIV',
        description: 'A timeline of events from FFXIV, the the critically acclaimed MMORPG Final Fantasy XIV with an expanded free trial which you can play through the entirety of A Realm Reborn and the award-winning Heavensward expansion and also the award-winning Stormblood exansion and also the award-winning Shadowbringers exansions up to level 80 for free with no restrictions on playtime.',
        sort_order: 2,
    },
    {
        id: '3',
        user_id: 'abc123',
        date_created: '2026-12-01T02:30:00Z',
        title: 'Establishment of Australian States',
        description: 'A timeline of when each state of Australia was established.',
        sort_order: 2,
    },
]

export const posts: Post[] = [
    {
        id: '0',
        timeline_id: '0',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Made a Macrosoft account',
        body: 'First post',
        timestamptz: 'November 11, 2026',
        link: 'https://www.example.com/',
        sort_order: 0
    },
    {
        id: '1',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Delaware was established',
        body: 'Congratulations!',
        timestamptz: 'December 7, 1787',
        link: 'https://www.example.com/',
        sort_order: 1
    },
    {
        id: '2',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Pennsylvania was established',
        body: 'Congratulations!',
        timestamptz: 'December 12, 1787',
        link: 'https://www.example.com/',
        sort_order: 2
    },
    {
        id: '3',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of New Jersey was established',
        body: 'Congratulations!',
        timestamptz: 'December 18, 1787',
        link: 'https://www.example.com/',
        sort_order: 3
    },
    {
        id: '4',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Georgia was established',
        body: 'Congratulations!',
        timestamptz: 'January 2, 1788',
        link: 'https://www.example.com/',
        sort_order: 4
    },
    {
        id: '5',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Connecticut was established',
        body: 'Congratulations!',
        timestamptz: 'January 9, 1788',
        link: 'https://www.example.com/',
        sort_order: 5
    },
    {
        id: '6',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Massachusetts was established',
        body: 'Congratulations!',
        timestamptz: 'February 6, 1788',
        link: 'https://www.example.com/',
        sort_order: 6
    },
    {
        id: '7',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Maryland was established',
        body: 'Congratulations!',
        timestamptz: 'April 28, 1788',
        link: 'https://www.example.com/',
        sort_order: 7
    },
    {
        id: '8',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of South Carolina was established',
        body: 'Congratulations!',
        timestamptz: 'May 23, 1788',
        link: 'https://www.example.com/',
        sort_order: 8
    },
    {
        id: '9',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of New Hampshire was established',
        body: 'Congratulations!',
        timestamptz: 'June 21, 1788',
        link: 'https://www.example.com/',
        sort_order: 9
    },
    {
        id: '10',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Virginia was established',
        body: 'Congratulations!',
        timestamptz: 'June 25, 1788',
        link: 'https://www.example.com/',
        sort_order: 10
    },
    {
        id: '11',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of New York was established',
        body: 'Congratulations!',
        timestamptz: 'July 26, 1788',
        link: 'https://www.example.com/',
        sort_order: 11
    },
    {
        id: '12',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of North Carolina was established',
        body: 'Congratulations!',
        timestamptz: 'November 21, 1789',
        link: 'https://www.example.com/',
        sort_order: 12
    },
    {
        id: '13',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Rhode Island was established',
        body: 'Congratulations!',
        timestamptz: 'May 29, 1790',
        link: 'https://www.example.com/',
        sort_order: 13
    },
    {
        id: '14',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Vermont was established',
        body: 'Congratulations!',
        timestamptz: 'March 4, 1791',
        link: 'https://www.example.com/',
        sort_order: 14
    },
    {
        id: '15',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Kentucky was established',
        body: 'Congratulations!',
        timestamptz: 'June 1, 1792',
        link: 'https://www.example.com/',
        sort_order: 15
    },
    {
        id: '16',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Tennessee was established',
        body: 'Congratulations!',
        timestamptz: 'June 1, 1796',
        link: 'https://www.example.com/',
        sort_order: 16
    },
    {
        id: '17',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Ohio was established',
        body: 'Congratulations!',
        timestamptz: 'March 1, 1803',
        link: 'https://www.example.com/',
        sort_order: 17
    },
    {
        id: '18',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Louisiana was established',
        body: 'Congratulations!',
        timestamptz: 'April 30, 1812',
        link: 'https://www.example.com/',
        sort_order: 18
    },
    {
        id: '19',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Indiana was established',
        body: 'Congratulations!',
        timestamptz: 'December 11, 1816',
        link: 'https://www.example.com/',
        sort_order: 19
    },
    {
        id: '20',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Mississippi was established',
        body: 'Congratulations!',
        timestamptz: 'December 10, 1817',
        link: 'https://www.example.com/',
        sort_order: 20
    },
    {
        id: '21',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Illinois was established',
        body: 'Congratulations!',
        timestamptz: 'December 3, 1818',
        link: 'https://www.example.com/',
        sort_order: 21
    },
    {
        id: '22',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Alabama was established',
        body: 'Congratulations!',
        timestamptz: 'December 14, 1819',
        link: 'https://www.example.com/',
        sort_order: 22
    },
    {
        id: '23',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Maine was established',
        body: 'Congratulations!',
        timestamptz: 'March 15, 1820',
        link: 'https://www.example.com/',
        sort_order: 23
    },
    {
        id: '24',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Missouri was established',
        body: 'Congratulations!',
        timestamptz: 'August 10, 1821',
        link: 'https://www.example.com/',
        sort_order: 24
    },
    {
        id: '25',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Arkansas was established',
        body: 'Congratulations!',
        timestamptz: 'June 15, 1836',
        link: 'https://www.example.com/',
        sort_order: 25
    },
    {
        id: '26',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Michigan was established',
        body: 'Congratulations!',
        timestamptz: 'January 26, 1837',
        link: 'https://www.example.com/',
        sort_order: 26
    },
    {
        id: '27',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Florida was established',
        body: 'Congratulations!',
        timestamptz: 'March 3, 1845',
        link: 'https://www.example.com/',
        sort_order: 27
    },
    {
        id: '28',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Texas was established',
        body: 'Congratulations!',
        timestamptz: 'December 29, 1845',
        link: 'https://www.example.com/',
        sort_order: 28
    },
    {
        id: '29',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Iowa was established',
        body: 'Congratulations!',
        timestamptz: 'December 28, 1846',
        link: 'https://www.example.com/',
        sort_order: 29
    },
    {
        id: '30',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Wisconsin was established',
        body: 'Congratulations!',
        timestamptz: 'May 29, 1848',
        link: 'https://www.example.com/',
        sort_order: 30
    },
    {
        id: '31',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of California was established',
        body: 'Congratulations!',
        timestamptz: 'September 9, 1850',
        link: 'https://www.example.com/',
        sort_order: 31
    },
    {
        id: '32',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Minnesota was established',
        body: 'Congratulations!',
        timestamptz: 'May 11, 1858',
        link: 'https://www.example.com/',
        sort_order: 32
    },
    {
        id: '33',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Oregon was established',
        body: 'Congratulations!',
        timestamptz: 'February 14, 1859',
        link: 'https://www.example.com/',
        sort_order: 33
    },
    {
        id: '34',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Kansas was established',
        body: 'Congratulations!',
        timestamptz: 'January 29, 1861',
        link: 'https://www.example.com/',
        sort_order: 34
    },
    {
        id: '35',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of West Virginia was established',
        body: 'Congratulations!',
        timestamptz: 'June 20, 1863',
        link: 'https://www.example.com/',
        sort_order: 35
    },
    {
        id: '36',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Nevada was established',
        body: 'Congratulations!',
        timestamptz: 'October 31, 1864',
        link: 'https://www.example.com/',
        sort_order: 36
    },
    {
        id: '37',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Nebraska was established',
        body: 'Congratulations!',
        timestamptz: 'March 1, 1867',
        link: 'https://www.example.com/',
        sort_order: 37
    },
    {
        id: '38',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Colorado was established',
        body: 'Congratulations!',
        timestamptz: 'August 1, 1876',
        link: 'https://www.example.com/',
        sort_order: 38
    },
    {
        id: '39',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of North Dakota was established',
        body: 'Congratulations!',
        timestamptz: 'November 2, 1889',
        link: 'https://www.example.com/',
        sort_order: 39
    },
    {
        id: '40',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of South Dakota was established',
        body: 'Congratulations!',
        timestamptz: 'November 2, 1889',
        link: 'https://www.example.com/',
        sort_order: 40
    },
    {
        id: '41',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Montana was established',
        body: 'Congratulations!',
        timestamptz: 'November 8, 1889',
        link: 'https://www.example.com/',
        sort_order: 41
    },
    {
        id: '42',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Washington was established',
        body: 'Congratulations!',
        timestamptz: 'November 11, 1889',
        link: 'https://www.example.com/',
        sort_order: 42
    },
    {
        id: '43',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Idaho was established',
        body: 'Congratulations!',
        timestamptz: 'July 3, 1890',
        link: 'https://www.example.com/',
        sort_order: 43
    },
    {
        id: '44',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Wyoming was established',
        body: 'Congratulations!',
        timestamptz: 'July 10, 1890',
        link: 'https://www.example.com/',
        sort_order: 44
    },
    {
        id: '45',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Utah was established',
        body: 'Congratulations!',
        timestamptz: 'January 4, 1896',
        link: 'https://www.example.com/',
        sort_order: 45
    },
    {
        id: '46',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Oklahoma was established',
        body: 'Congratulations!',
        timestamptz: 'November 16, 1907',
        link: 'https://www.example.com/',
        sort_order: 46
    },
    {
        id: '47',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of New Mexico was established',
        body: 'Congratulations!',
        timestamptz: 'January 6, 1912',
        link: 'https://www.example.com/',
        sort_order: 47
    },
    {
        id: '48',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Arizona was established',
        body: 'Congratulations!',
        timestamptz: 'February 14, 1912',
        link: 'https://www.example.com/',
        sort_order: 48
    },
    {
        id: '49',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Alaska was established',
        body: 'Congratulations!',
        timestamptz: 'January 3, 1959',
        link: 'https://www.example.com/',
        sort_order: 49
    },
    {
        id: '50',
        timeline_id: '1',
        date_created: '2022-02-14T12:15:30Z',
        title: 'The state of Hawaii was established',
        body: 'Congratulations!',
        timestamptz: 'August 21, 1959',
        link: 'https://www.example.com/',
        sort_order: 50
    },
    {
        id: '51',
        timeline_id: '2',
        date_created: '2022-02-14T12:15:30Z',
        title: 'A Realm Reborn',
        body: 'Released on August 27, 2013',
        timestamptz: 'August 27, 2013',
        link: 'https://www.example.com/',
        sort_order: 0
    },
    {
        id: '52',
        timeline_id: '2',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Heavensward',
        body: 'Released on June 23, 2015',
        timestamptz: 'June 23, 2015',
        link: 'https://www.example.com/',
        sort_order: 1
    },
    {
        id: '53',
        timeline_id: '2',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Stormblood',
        body: 'Released on June 20, 2017',
        timestamptz: 'June 20, 2017',
        link: 'https://www.example.com/',
        sort_order: 2
    },
    {
        id: '54',
        timeline_id: '2',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Shadowbringers',
        body: 'Released on July 2, 2019',
        timestamptz: 'July 2, 2019',
        link: 'https://www.example.com/',
        sort_order: 3
    },
    {
        id: '55',
        timeline_id: '2',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Endwalker',
        body: 'Released on December 7, 2021',
        timestamptz: 'December 7, 2021',
        link: 'https://www.example.com/',
        sort_order: 4
    },
    {
        id: '56',
        timeline_id: '2',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Dawntrail',
        body: 'Released on July 2, 2024',
        timestamptz: 'July 2, 2024',
        link: 'https://www.example.com/',
        sort_order: 5
    },
    {
        id: '57',
        timeline_id: '2',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Evercold',
        body: 'Releasing on January 23, 2027',
        timestamptz: 'January 23, 2027',
        link: 'https://www.example.com/',
        sort_order: 6
    },
    {
        id: '58',
        timeline_id: '0',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Made a Doodle account',
        body: 'Second post',
        timestamptz: 'November 11, 2026',
        link: 'https://www.example.com/',
        sort_order: 1
    },
    {
        id: '59',
        timeline_id: '0',
        date_created: '2022-02-14T12:15:30Z',
        title: 'Made a Yohuu account',
        body: 'Third post',
        timestamptz: 'November 11, 2026',
        link: 'https://www.example.com/',
        sort_order: 2
    },
    {
        id: "60",
        timeline_id: "3",
        date_created: "2024-05-15T12:38:45Z",
        title: "Foundation of New South Wales",
        body: "New South Wales was established as a British colony on January 26, 1788.",
        timestamptz: "January 26, 1788",
        link: "https://www.example.com/",
        sort_order: 0
    },
    {
        id: "61",
        timeline_id: "3",
        date_created: "2024-05-15T12:39:12Z",
        title: "Foundation of Victoria",
        body: "Victoria was separated from New South Wales and became an independent colony on July 1, 1851.",
        timestamptz: "July 1, 1851",
        link: "https://www.example.com/",
        sort_order: 1
    },
    {
        id: "62",
        timeline_id: "3",
        date_created: "2024-05-15T12:39:28Z",
        title: "Foundation of Queensland",
        body: "Queensland was established as a separate colony on December 10, 1859.",
        timestamptz: "December 10, 1859",
        link: "https://www.example.com/",
        sort_order: 2
    },
    {
        id: "63",
        timeline_id: "3",
        date_created: "2024-05-15T12:39:41Z",
        title: "Foundation of South Australia",
        body: "South Australia was proclaimed as a colony on December 28, 1836.",
        timestamptz: "December 28, 1836",
        link: "https://www.example.com/",
        sort_order: 3
    },
    {
        id: "64",
        timeline_id: "3",
        date_created: "2024-05-15T12:39:56Z",
        title: "Foundation of Western Australia",
        body: "Western Australia was established as a separate colony on June 1, 1829.",
        timestamptz: "June 1, 1829",
        link: "https://www.example.com/",
        sort_order: 4
    },
    {
        id: "65",
        timeline_id: "3",
        date_created: "2024-05-15T12:40:13Z",
        title: "Foundation of Tasmania",
        body: "Tasmania was established as a separate colony on December 1, 1825.",
        timestamptz: "December 1, 1825",
        link: "https://www.example.com/",
        sort_order: 5
    },
    {
        id: "66",
        timeline_id: "3",
        date_created: "2024-05-15T12:40:30Z",
        title: "Foundation of the Northern Territory",
        body: "The Northern Territory was established as a separate colony on January 1, 1911.",
        timestamptz: "January 1, 1911",
        link: "https://www.example.com/",
        sort_order: 6
    }
];