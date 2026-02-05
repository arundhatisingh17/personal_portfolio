exports.onCreateWebpackConfig = ({ actions, getConfig }) => {
  const config = getConfig()

  config.module.rules = [
    ...config.module.rules.filter(
      rule => String(rule.test) !== String(/\.mjs$/)
    ),
    {
      test: /\.mjs$/,
      include: /node_modules/,
      type: "javascript/auto",
    },
  ]

  actions.replaceWebpackConfig(config)
}
