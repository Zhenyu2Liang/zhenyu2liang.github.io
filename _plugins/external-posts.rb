require 'feedjira'
require 'httparty'
require 'jekyll'

module ExternalPosts
  class ExternalPostsGenerator < Jekyll::Generator
    safe true
    priority :high

    def generate(site)
      Array(site.config['external_sources']).each do |src|
        entries_for(src).each do |entry|
          next if entry.title.to_s.strip.empty? || !entry.published
          next unless entry.url.to_s.match?(%r{\Ahttps?://}i)

          slug = Jekyll::Utils.slugify(entry.title)
          next if slug.empty?

          path = site.in_source_dir("_posts/#{slug}.md")
          doc = Jekyll::Document.new(path, site: site, collection: site.posts)
          doc.data.merge!(
            'external_source' => src['name'],
            'feed_content' => entry.content,
            'title' => entry.title,
            'description' => entry.summary,
            'date' => entry.published,
            'redirect' => entry.url
          )
          site.posts.docs << doc
        end
      end
    end

    private

    def entries_for(src)
      response = HTTParty.get(src.fetch('rss_url'), timeout: 8)
      return Feedjira.parse(response.body).entries if response.success?

      Jekyll.logger.warn('External posts:', "Skipping #{src['name']} (HTTP #{response.code})")
      []
    rescue StandardError => e
      Jekyll.logger.warn('External posts:', "Skipping #{src['name']} (#{e.message})")
      []
    end
  end
end
