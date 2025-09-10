class AbrigoAnimais {
	encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
		// lista de animais
		const listaAnimais = {
			Rex: ["RATO", "BOLA"],
			Mimi: ["BOLA", "LASER"],
			Fofo: ["BOLA", "RATO", "LASER"],
			Zero: ["RATO", "BOLA"],
			Bola: ["CAIXA", "NOVELO"],
			Bebe: ["LASER", "RATO", "BOLA"],
			Loco: ["SKATE", "RATO"],
		};

		// split para poder separar os brinquedos e animais pq vem em string
		let brinquedos1 = brinquedosPessoa1.split(",");
		let brinquedos2 = brinquedosPessoa2.split(",");
		let animais = ordemAnimais.split(",");

		// Verifica se tem animal inválido
		for (let i = 0; i < animais.length; i++) {
			let animal = animais[i];
			if (!listaAnimais[animal]) {
				return { erro: "Animal inválido" };
			}
		}

		// animais repetidos
		for (let i = 0; i < animais.length; i++) {
			for (let j = i + 1; j < animais.length; j++) {
				if (animais[i] === animais[j]) {
					return { erro: "Animal inválido" };
				}
			}
		}

		// brinquedos repetidos
		// brinquedo 1
		for (let i = 0; i < brinquedos1.length; i++) {
			for (let j = i + 1; j < brinquedos1.length; j++) {
				if (brinquedos1[i] === brinquedos1[j]) {
					return { erro: "Brinquedo inválido" };
				}
			}
		}
		// brinquedo 2
		for (let i = 0; i < brinquedos2.length; i++) {
			for (let j = i + 1; j < brinquedos2.length; j++) {
				if (brinquedos2[i] === brinquedos2[j]) {
					return { erro: "Brinquedo inválido" };
				}
			}
		}

		// ====================================

		// variáveis dos resultados
		let resultadoFinal = [];
		let pessoa1Adotou = 0;
		let pessoa2Adotou = 0;

		// cada animal
		for (let i = 0; i < animais.length; i++) {
			let animal = animais[i];
			let brinquedosNecessarios = listaAnimais[animal];

			// lógica do loco
			if (animal === "Loco" && animais.length === 1) {
				resultadoFinal.push(animal + " - abrigo");
			}

			// teste da primeira pessoa
			let pessoa1Pode = true;
			let pos1 = 0;
			for (let j = 0; j < brinquedosNecessarios.length; j++) {
				let achou = false;
				while (pos1 < brinquedos1.length) {
					if (brinquedos1[pos1] === brinquedosNecessarios[j]) {
						achou = true;
						pos1++;
						break;
					}
					pos1++;
				}
				if (!achou) {
					pessoa1Pode = false;
					break;
				}
			}

			// teste da segunda pessoa
			let pessoa2Pode = true;
			let pos2 = 0;
			for (let j = 0; j < brinquedosNecessarios.length; j++) {
				let achou = false;
				while (pos2 < brinquedos2.length) {
					if (brinquedos2[pos2] === brinquedosNecessarios[j]) {
						achou = true;
						pos2++;
						break;
					}
					pos2++;
				}
				if (!achou) {
					pessoa2Pode = false;
					break;
				}
			}

			// quem fica com o bicho
			if (pessoa1Pode && pessoa2Pode) {
				resultadoFinal.push(animal + " - abrigo");
			} else if (pessoa1Pode && pessoa1Adotou < 3) {
				resultadoFinal.push(animal + " - pessoa 1");
				pessoa1Adotou++;
			} else if (pessoa2Pode && pessoa2Adotou < 3) {
				resultadoFinal.push(animal + " - pessoa 2");
				pessoa2Adotou++;
			} else {
				resultadoFinal.push(animal + " - abrigo");
			}
		}

		// colocando em ordem alfabetca o resultado
		resultadoFinal.sort();

		return {
			lista: resultadoFinal,
		};
	}
}

export { AbrigoAnimais as AbrigoAnimais };
