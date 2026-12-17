.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1333 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1333 demo

grafico:
	./bin/ara1333 grafico > assets/grafico.svg

serve:
	./bin/ara1333 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1333 grafico > /tmp/ara1333-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1333-grafico-check.svg
	./bin/ara1333 demo > /dev/null
	./bin/ara1333 explore exemplo/consulta.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
