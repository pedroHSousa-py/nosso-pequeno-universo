/** Gerador pseudoaleatório determinístico (as estrelas ficam sempre no mesmo lugar). */
export function seeded(seed = 1) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
}

/** "Saco" embaralhado: entrega itens sem repetir até acabar, e nunca repete o último entre rodadas. */
export function createShuffleBag(length, rnd = Math.random) {
  let bag = []
  let last = -1
  const refill = () => {
    bag = Array.from({ length }, (_, i) => i)
    for (let i = bag.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1))
      ;[bag[i], bag[j]] = [bag[j], bag[i]]
    }
    if (length > 1 && bag[bag.length - 1] === last) {
      ;[bag[0], bag[bag.length - 1]] = [bag[bag.length - 1], bag[0]]
    }
  }
  return {
    next() {
      if (!bag.length) refill()
      last = bag.pop()
      return last
    },
  }
}
