// Convert Bulgarian text to URL-friendly slug
export function generateSlug(text: string): string {
    const bulgToLatin: { [key: string]: string } = {
        'а': 'a', 'б': 'b', 'в': 'v', 'г': 'g', 'д': 'd', 'е': 'e', 'ж': 'zh',
        'з': 'z', 'и': 'i', 'й': 'y', 'к': 'k', 'л': 'l', 'м': 'm', 'н': 'n',
        'о': 'o', 'п': 'p', 'р': 'r', 'с': 's', 'т': 't', 'у': 'u', 'ф': 'f',
        'х': 'h', 'ц': 'ts', 'ч': 'ch', 'ш': 'sh', 'щ': 'sht', 'ъ': 'a',
        'ю': 'yu', 'я': 'ya', 'ё': 'yo',
        'А': 'a', 'Б': 'b', 'В': 'v', 'Г': 'g', 'Д': 'd', 'Е': 'e', 'Ж': 'zh',
        'З': 'z', 'И': 'i', 'Й': 'y', 'К': 'k', 'Л': 'l', 'М': 'm', 'Н': 'n',
        'О': 'o', 'П': 'p', 'Р': 'r', 'С': 's', 'Т': 't', 'У': 'u', 'Ф': 'f',
        'Х': 'h', 'Ц': 'ts', 'Ч': 'ch', 'Ш': 'sh', 'Щ': 'sht', 'Ъ': 'a',
        'Ю': 'yu', 'Я': 'ya', 'Ё': 'yo',
    };

    let slug = text.toLowerCase();

    // Replace Bulgarian characters
    slug = slug.split('').map(char => bulgToLatin[char] || char).join('');

    // Remove non-alphanumeric characters except hyphens
    slug = slug.replace(/[^\w\-]/g, ' ').trim();

    // Replace spaces with hyphens
    slug = slug.replace(/\s+/g, '-');

    // Remove multiple consecutive hyphens
    slug = slug.replace(/-+/g, '-');

    return slug;
}
