cat > README.md << 'EOF'
# CacheRoute

Problem: 3 llama.cpp servers mein har server ki KV cache alag hoti hai. Request galat server par gayi to poora prompt dobara padhna padta hai (slow).

## Day 1: cache test
Same 401-token prompt 2 baar bheja: pehli baar prompt eval 1501 ms, doosri baar 15.6 ms.

Screenshot: docs/cache-test.webp
EOF
