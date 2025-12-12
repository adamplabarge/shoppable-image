<?php
/**
 * Handles plugin conflict prevention between Free and Pro versions.
 * 
 * @package ShoppableImagePro
 * @since 1.0.1
 */
class ShoppableImagePro_Conflict_Manager {

	/**
	 * The text domain of this plugin (Pro).
	 *
	 * @var string
	 */
	protected $this_textdomain = 'wpplugz-shoppable-image-pro';

	/**
	 * The text domain of the conflicting plugin (Free).
	 *
	 * @var string
	 */
	protected $conflict_textdomain = 'wpplugz-shoppable-image';

	/**
	 * Path to this plugin's main file.
	 *
	 * @var string
	 */
	protected $plugin_file;

	/**
	 * Constructor.
	 *
	 * @param string $plugin_file Full path to this plugin's main file.
	 */
	public function __construct( $plugin_file ) {
		$this->plugin_file = $plugin_file;

		register_activation_hook( $this->plugin_file, [ $this, 'activation_check' ] );
		add_action( 'admin_init', [ $this, 'admin_conflict_check' ] );
	}

	/**
	 * Check if another plugin with a given text domain is active.
	 *
	 * @param string $text_domain The text domain to check.
	 * @return bool
	 */
	protected function is_plugin_with_textdomain_active( $text_domain ) {
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		$all_plugins = get_plugins();
		foreach ( $all_plugins as $file => $data ) {
			if ( ! empty( $data['TextDomain'] ) && $data['TextDomain'] === $text_domain ) {
				if ( is_plugin_active( $file ) || ( is_multisite() && is_plugin_active_for_network( $file ) ) ) {
					return true;
				}
			}
		}

		return false;
	}

	/**
	 * Find all plugin files with a given text domain.
	 *
	 * @param string $text_domain The text domain to search for.
	 * @return array
	 */
	protected function find_plugins_by_textdomain( $text_domain ) {
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		$matches = [];
		$all     = get_plugins();

		foreach ( $all as $file => $data ) {
			if ( ! empty( $data['TextDomain'] ) && $data['TextDomain'] === $text_domain ) {
				$matches[] = $file;
			}
		}

		return $matches;
	}

	/**
	 * Activation hook: block activation if the conflicting plugin is active.
	 */
	public function activation_check() {
		if ( $this->is_plugin_with_textdomain_active( $this->conflict_textdomain ) ) {
			deactivate_plugins( plugin_basename( $this->plugin_file ) );
			wp_die(
				'Shoppable Image Pro cannot be activated while the Shoppable Image (Free) version is active. Please deactivate the Free version first.',
				'Plugin Activation Error',
				[ 'back_link' => true ]
			);
		}
	}

	/**
	 * Admin init: if the conflicting plugin is active, deactivate this one and show a notice.
	 */
	public function admin_conflict_check() {
		if ( ! is_admin() ) {
			return;
		}

		if ( ! $this->is_plugin_with_textdomain_active( $this->conflict_textdomain ) ) {
			return;
		}

		$conflict_files   = $this->find_plugins_by_textdomain( $this->conflict_textdomain );
		$conflict_network = false;

		foreach ( $conflict_files as $f ) {
			if ( is_multisite() && is_plugin_active_for_network( $f ) ) {
				$conflict_network = true;
				break;
			}
		}

		if ( is_plugin_active( plugin_basename( $this->plugin_file ) ) || ( is_multisite() && is_plugin_active_for_network( plugin_basename( $this->plugin_file ) ) ) ) {
			deactivate_plugins( plugin_basename( $this->plugin_file ) );

			add_action(
				'admin_notices',
				function() use ( $conflict_network ) {
					if ( $conflict_network ) {
						echo '<div class="error"><p><strong>Shoppable Image Pro was deactivated.</strong> The Free plugin is network-activated—deactivate the Free plugin network-wide before activating Pro.</p></div>';
					} else {
						echo '<div class="error"><p><strong>Shoppable Image Pro was deactivated.</strong> The Free plugin is active. Please deactivate the Free plugin before activating Pro.</p></div>';
					}
				}
			);
		}
	}
}
