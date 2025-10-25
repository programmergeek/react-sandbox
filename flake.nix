{
  description = "A react playground to expiriment and understand the how it works under the hood";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
    flake-utils.url = "github:numtide/flake-utils";
  };

  outputs = { self, nixpkgs, flake-utils }@inputs: 
    flake-utils.lib.eachDefaultSystem(system: 
	let
	    pkgs = nixpkgs.legacyPackages.${system};
	in {
	    devShells.default = pkgs.mkShell {
		    buildInputs = with pkgs; [
			pnpm
			nodejs_22
		    ];

		    shellHook = ''
			echo "Node.js $(node --version) development environment"
			echo "PNPM $(pnpm --version)"
			export PATH="$PATH:$PNPM_HOME"
			'';
		};

	}
    );
}
