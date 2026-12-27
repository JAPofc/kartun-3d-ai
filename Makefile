.PHONY: help sync test install install-% list dry-run clean zip

help:
	@echo "Perintah: sync | test | list | install [PLATFORM=...] | install-<platform> | dry-run | zip"

sync:
	python3 scripts/sync.py

test:
	bash scripts/selftest.sh

list:
	bash install.sh --list

install:
	bash install.sh $(PLATFORM)

install-%:
	bash install.sh $*

dry-run:
	bash install.sh --dry-run $(PLATFORM)

zip:
	git archive --format=zip -o kartun-3d-ai.zip HEAD
	@echo " -> kartun-3d-ai.zip"

clean:
	rm -f kartun-3d-ai.zip
