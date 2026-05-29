export const languages = {
	en: 'English',
	vi: 'Tiếng Việt',
} as const;

export const localeCodes = {
	en: 'EN',
	vi: 'VI',
} as const;

export const defaultLang = 'en';
export const showDefaultLang = false;

export const ui = {
	en: {
		'nav.home': 'Home',
		'nav.blog': 'Blog',
		'nav.about': 'About',
		'lang.switch': 'Switch language',
		'home.title': 'Hello, Astronaut!',
		'home.welcome':
			'Welcome to the official Astro blog starter template. This template serves as a lightweight, minimally-styled starting point for anyone looking to build a personal website, blog, or portfolio with Astro.',
		'home.integrations':
			'This template comes with a few integrations already configured in your astro.config.mjs file. You can customize your setup with Astro Integrations to add tools like Tailwind, React, or Vue to your project.',
		'home.ideas': 'Here are a few ideas on how to get started with the template:',
		'home.idea1': 'Edit this page in src/pages/index.astro',
		'home.idea2': 'Edit the site header items in src/components/Header.astro',
		'home.idea3': 'Add your name to the footer in src/components/Footer.astro',
		'home.idea4': 'Check out the included blog posts in src/content/blog/',
		'home.idea5': 'Customize the blog post page layout in src/layouts/BlogPost.astro',
		'home.fun':
			'Have fun! If you get stuck, remember to read the docs or join us on Discord to ask questions.',
		'home.alternate':
			'Looking for a blog template with a bit more personality? Check out astro-blog-template by Maxi Ferreira.',
		'about.title': 'About Me',
		'about.description': 'Lorem ipsum dolor sit amet',
		'post.lastUpdated': 'Last updated on',
		'post.readingTime': 'min read',
		'post.prev': 'Previous',
		'post.next': 'Next',
		'blog.title': 'Blog',
		'blog.description': 'Articles and updates',
		'blog.tagged': 'Posts tagged',
		'blog.page': 'Page',
		'blog.of': 'of',
		'blog.newer': 'Newer posts',
		'blog.older': 'Older posts',
		'footer.copyright': 'All rights reserved.',
	},
	vi: {
		'nav.home': 'Trang chủ',
		'nav.blog': 'Blog',
		'nav.about': 'Giới thiệu',
		'lang.switch': 'Đổi ngôn ngữ',
		'home.title': 'Xin chào, Phi hành gia!',
		'home.welcome':
			'Chào mừng bạn đến với mẫu blog Astro chính thức. Đây là điểm khởi đầu gọn nhẹ cho website cá nhân, blog hoặc portfolio với Astro.',
		'home.integrations':
			'Mẫu này đã cấu hình sẵn vài integration trong astro.config.mjs. Bạn có thể thêm Tailwind, React hoặc Vue qua Astro Integrations.',
		'home.ideas': 'Một vài gợi ý để bắt đầu với mẫu này:',
		'home.idea1': 'Chỉnh trang này tại src/pages/vi/index.astro',
		'home.idea2': 'Chỉnh header tại src/components/Header.astro',
		'home.idea3': 'Thêm tên bạn vào footer tại src/components/Footer.astro',
		'home.idea4': 'Xem bài viết blog trong src/content/blog/',
		'home.idea5': 'Tùy chỉnh layout bài viết tại src/layouts/BlogPost.astro',
		'home.fun':
			'Chúc bạn vui! Nếu gặp khó khăn, hãy đọc tài liệu hoặc tham gia Discord của Astro.',
		'home.alternate':
			'Bạn muốn mẫu blog có chút cá tính hơn? Xem astro-blog-template của Maxi Ferreira.',
		'about.title': 'Về tôi',
		'about.description': 'Lorem ipsum dolor sit amet',
		'post.lastUpdated': 'Cập nhật lần cuối',
		'post.readingTime': 'phút đọc',
		'post.prev': 'Bài trước',
		'post.next': 'Bài sau',
		'blog.title': 'Blog',
		'blog.description': 'Bài viết và cập nhật',
		'blog.tagged': 'Bài viết gắn thẻ',
		'blog.page': 'Trang',
		'blog.of': 'trên',
		'blog.newer': 'Bài mới hơn',
		'blog.older': 'Bài cũ hơn',
		'footer.copyright': 'Bảo lưu mọi quyền.',
	},
} as const;

export const routes = {
	vi: {
		about: 'gioi-thieu',
	},
} as const;
