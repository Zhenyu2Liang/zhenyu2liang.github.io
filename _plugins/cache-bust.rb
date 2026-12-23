require 'digest/sha2'

module Jekyll
  module CacheBust
    # Compute once per build, including watch-mode rebuilds.
    Jekyll::Hooks.register :site, :pre_render do |site|
      sass_dir = site.in_source_dir(site.config.dig('sass', 'sass_dir') || '_sass')
      inputs = Dir.glob(File.join(sass_dir, '**', '*.{sass,scss}')).sort
      inputs << site.in_source_dir('assets/css/main.scss')
      digest = Digest::SHA256.new
      digest << site.config['max_width'].to_s
      inputs.each { |path| digest << Digest::SHA256.file(path).digest }
      site.config['main_css_version'] = digest.hexdigest[0, 16]
    end

    def bust_css_cache(file_name)
      "#{file_name}?v=#{@context.registers[:site].config['main_css_version']}"
    end

    def bust_file_cache(file_name)
      site = @context.registers[:site]
      path = file_name.delete_prefix(site.config['baseurl'].to_s)
      digest = Digest::SHA256.file(site.in_source_dir(path))
      "#{file_name}?v=#{digest.hexdigest[0, 16]}"
    end
  end
end

Liquid::Template.register_filter(Jekyll::CacheBust)
