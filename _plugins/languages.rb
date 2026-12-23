# Generate both languages from each page, sharing the bibliography and stable anchors.
module Jekyll
  class ChinesePages < Generator
    safe true
    priority :high

    def generate(site)
      pages = site.pages.select { |page| page.data["bilingual"] }
      pages.each do |page|
        page.data["lang"] = "en"
        page.data["english_url"] = page.url
        page.data["chinese_url"] = "/zh#{page.url}"

        translated = PageWithoutAFile.new(site, site.source, "zh", page.name)
        translated.content = page.content.dup
        translated.data.merge!(page.data).merge!(
          "lang" => "zh-CN",
          "locale_prefix" => "/zh",
          "permalink" => page.data["chinese_url"],
          "nav" => false
        )
        zh = site.data.fetch("zh")
        translated.data["title"] = zh.fetch(page.data["title"])
        translated.data["description"] = zh.fetch(page.data["description"], zh.fetch("description"))
        site.pages << translated
      end
    end
  end

  module LanguageFilter
    # Leave names, numbers and other untranslated values intact.
    def localize(text)
      return text unless @context.registers[:page]["lang"] == "zh-CN"

      @context.registers[:site].data.fetch("zh").fetch(text, text)
    end
  end
end

Liquid::Template.register_filter(Jekyll::LanguageFilter)
